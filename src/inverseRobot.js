'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);
  const result = {};

  if ([...new Set(values)].length !== values.length) {
    return null;
  }

  Object.keys(robot).forEach(key => {
    result[robot[key]] = key;
  });

  return result;
}

module.exports = inverseRobot;
