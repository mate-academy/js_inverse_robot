'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const mirrorObject = {};
  const keys = Object.keys(robot);
  const values = Object.values(robot);

  for (let i = 0; i < values.length; i++) {
    mirrorObject[values[i]] = keys[i];
  }

  if (Object.keys(mirrorObject).length === keys.length) {
    return mirrorObject;
  }

  return null;
}

module.exports = inverseRobot;
