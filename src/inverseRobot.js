'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const returnRobot = {};
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const set = new Set(values);

  if (values.length > set.size) {
    return null;
  }

  for (let i = 0; i < keys.length; i++) {
    returnRobot[values[i]] = keys[i];
  }

  return returnRobot;
}

module.exports = inverseRobot;
